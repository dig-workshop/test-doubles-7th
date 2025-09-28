// !!!このファイルは変更しないでください!!!
export type Firework = {
    fire: () => void
}

export type Auth = {
    authenticate: (username: string,  password: string) => boolean
}

export type LaunchFireworkSystem = {
    launch: (firework: Firework, auth: Auth) => void
}
