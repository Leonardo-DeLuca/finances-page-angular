// FILE (USERS-SERVICE.TS) - Serviço responsável pela comunicação com a API de usuários.
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SignUpData} from '../interfaces/signupdata-interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private apiUrl = 'http://localhost:3000/users'

  // LINK cmts#HTTPCLIENT
  constructor(private http: HttpClient){}

  // NOTE - Método para cadastrar (sign up) um novo usuário.  Recebe dados tipados por SignUpData* e retorna um Observable** com a resposta da API.
  //* LINK src\app\interfaces\signupdata-interface.ts
  //** LINK cmts#OBSERVABLE
  signUp(data: SignUpData): Observable<any>{
    return this.http.post(this.apiUrl, data);
  }
}
