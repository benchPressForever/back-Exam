import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';


async function bootstrap() {
  	const app = await NestFactory.create(AppModule)
	

	app.setGlobalPrefix('api')
	app.use(cookieParser())
	app.enableCors({
	origin: true,
	/*[
		'http://localhost:4201',
		'http://10.0.2.2:4201',      // Android эмулятор
		'http://172.17.55.126:4201', // Ваш IP ⬅️ ДОБАВЬТЕ ЭТО
		'http://192.168.206.1:4201', // Дополнительные IP
		'http://192.168.183.1:4201'],*/
	credentials: true,
	});

	await app.listen(4201)
  
}
bootstrap();
