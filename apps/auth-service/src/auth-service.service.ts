import { DatabaseService, users } from '@app/database';
import { KAFKA_TOPICS, KAFKASERVICE } from '@app/kafka';
import {
  ConflictException,
  Inject,
  Injectable,
  OnModuleInit,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ClientKafka } from '@nestjs/microservices';
import { eq } from 'drizzle-orm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthServiceService implements OnModuleInit {
  constructor(
    @Inject(KAFKASERVICE) private readonly kafkaClinet: ClientKafka,
    private readonly dbService: DatabaseService,
    private readonly jwtService: JwtService,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.kafkaClinet.connect();
  }

  async register(name: string, email: string, password: string) {
    // check is user exists
    const exisingUser = await this.dbService.db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (exisingUser.length > 0) {
      throw new ConflictException('User already exist');
    }

    // console.log({ name, email, password });
    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const [user] = await this.dbService.db
      .insert(users)
      .values({
        email,
        password: hashedPassword,
        name,
      })
      .returning();

    // send user registered event
    this.kafkaClinet.emit(KAFKA_TOPICS.USER_REGISTERED, {
      userId: user.id,
      email: user.email,
      name: user.name,
      timestamp: new Date().toISOString(),
    });

    return { message: 'User registered Successfully', userId: user.id };
  }

  async login(email: string, password: string) {
    const allUsers = await this.dbService.db.select().from(users);
    console.log('All users in DB:', allUsers);

    const [user] = await this.dbService.db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    console.log('User found:', user ? 'YES' : 'NO');
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Invaild credentials');
    }

    if (user) {
      const passwordMatch = await bcrypt.compare(password, user.password);
      console.log('Password match:', passwordMatch);
      console.log('Stored hash:', user.password);
    }

    const token = this.jwtService.sign({ sub: user.id, email: user.email });
    console.log(token);

    this.kafkaClinet.emit(KAFKA_TOPICS.USER_LOGIN, {
      userId: user.id,
      timestamp: new Date().toISOString(),
    });

    return {
      access_token: token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  async getProfile(userId: string) {
    const [user] = await this.dbService.db
      .select({
        id: users.id,
        email: users.email,
        name: users.name,
        role: users.role,
      })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return user;
  }
}
