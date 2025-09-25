// FILE (AUTH-SERVICE.TS) - Service responsável pela autenticação do usuário.
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { catchError, Observable, of, tap } from 'rxjs';
import { LoginResponse } from '../interfaces/login-response-interface';
import { LoggedUser } from '../interfaces/loggeduser-interface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient); // LINK cmts#HTTPCLIENT
  private apiUrl = 'http://localhost:3000/auth';

  // NOTE - signal* user que pode receber um LoggedUser** ou null (sem usuário logado) - usado para salvar os dados do usuário logado para utilização posterior.
  //* LINK - cmts#SIGNALS
  //** LINK - src\app\interfaces\loggeduser-interface.ts
  user = signal<LoggedUser | null>(null);

  // NOTE - Método de Login. recebe email e senha e retorna um Observable* de tipo LoginResponse**
  //* LINK - cmts#OBSERVABLE
  //** LINK - src\app\interfaces\login-response-interface.ts
  login(email: string, password: string): Observable<LoginResponse>{
    // NOTE - Realiza um post para a url/login, passando o email e senha, após isso faz um pipe* com tap** para salvar a resposta da requisição no localStorage 'token' e chama a função de fetchUser.
    //* LINK - cmts#PIPE
    //** LINK - cmts#TAP
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, {email, password}).pipe(
      tap(res => {
        // NOTE - Salva o token para ser usado depois para verificar login e autenticação.
        localStorage.setItem('token', res.access_token);
        this.fetchUser(res.access_token);
      })
    )
  }

  // NOTE - Método de logout remove o token do localStorage e seta o signal user para null.
  logout(){
    localStorage.removeItem('token');
    this.user.set(null);
  }

  // NOTE - Método auxiliar para pegar o token do localStorage.
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // NOTE - Método para verificar se está logado.
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // NOTE - Método para buscar o usuário logado com base no token JWT.
  fetchUser(token: string){
    // NOTE - Faz uma requisição GET para a rota /users/me, enviando o token no header Authorization (Bearer token).
    this.http.get<LoggedUser>('http://localhost:3000/users/me',{
      headers: {Authorization: `Bearer ${token}`}
    }).pipe(
      catchError(() => of(null))
          // NOTE - Ao se inscrever, recebemos o usuário logado (ou null em caso de erro). Esse valor é armazenado em um signal.
    ).subscribe(user => this.user.set(user));
  }
}
