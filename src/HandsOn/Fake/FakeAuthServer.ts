import {AuthServer, User} from './Types'

// TODO: Fakeの役割を果たすように書き換えてください
export default class FakeAuthServer implements AuthServer {
    private authedUsers: string[] = []

    login(userId: string): void {
        // TODO①: authedUsersにユーザーIDを保存するように書き加えてください
    }

    getUser(userId: string): Promise<User | undefined> {
        // TODO②: authedUsersにユーザーIDが含まれていた場合にのみユーザー情報を返すように書き換えてください
        return Promise.resolve(undefined)
    }
}