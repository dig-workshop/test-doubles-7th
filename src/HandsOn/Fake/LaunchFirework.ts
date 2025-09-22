import {AuthServer, LaunchFireworkSystem, Firework} from './Types'

export class LaunchFireworkImpl implements LaunchFireworkSystem {
    firework: Firework
    authServer: AuthServer

    constructor(firework: Firework, authServer: AuthServer) {
        this.firework = firework
        this.authServer = authServer
    }

    login(userId: string) {
        // TODO④: userIdを使ってauthServerのloginを呼び出してログイン処理を行うように実装してください
    }

    async launchBy(userId: string) {
        // TODO⑤: userIdを使ってauthServerからgetUserを呼び出してユーザー情報が取得できた場合のみfireメソッドを呼び出すように書き換えてください
        this.firework.fire()
    }
}