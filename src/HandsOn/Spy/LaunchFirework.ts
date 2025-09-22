import {LaunchFireworkSystem, Firework} from './Types'

//TODO: テストが通るようにlaunchメソッドを実装してください
export class LaunchFireworkImpl implements LaunchFireworkSystem {
    firework: Firework
    password: string

    constructor(firework: Firework, password: string) {
        this.firework = firework
        this.password = password
    }

    launch() {
        //TODO②: パスワードが正しい場合にだけfire()が呼ばれるような実装をしてください
    }
}