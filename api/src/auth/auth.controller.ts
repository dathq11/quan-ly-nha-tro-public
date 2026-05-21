import { Body, Controller, Post } from '@nestjs/common'
import { AuthService } from './auth.service'
import { Public } from './public.decorator'

interface LoginBody {
  username: string
  password: string
}

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @Post('login')
  login(@Body() body: LoginBody) {
    return this.auth.login(body.username, body.password)
  }
}
