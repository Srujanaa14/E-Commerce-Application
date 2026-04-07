import {IsEmail,Matches,IsOptional} from 'class-validator';

export class logindto {

    @IsOptional()
    @IsEmail()
    email:string;


    @IsOptional()
    @Matches(/^(?=.*[A-Za-z])(?=.*\d).{8,}$/, {message:'password must be at least 8 characters long and contain at least one letter and one number'})
    password:string;

}
