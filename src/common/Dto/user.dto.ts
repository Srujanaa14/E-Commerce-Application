import {IsString,IsEmail,Matches,IsIn,IsOptional,IsNumber} from 'class-validator'

export class UserDto{

        @IsString()
        firstName:string;
    
        @IsString()
        lastName:string;
    
        @IsIn(['male','female','other'],{message:'gender must be either male,   female or other'})
        gender:string;
    
        @IsEmail()
        email:string;
    
        @IsOptional()
        @IsNumber()
        phoneNumber:string;
    
        @IsOptional()
        @Matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, {message:'password must be at least 8 characters long and contain at least one letter and one number'})
        password:string;
        
}
