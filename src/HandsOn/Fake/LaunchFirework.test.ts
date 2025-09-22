import {SpyFirework} from './SpyFirework'
import {LaunchFireworkImpl} from './LaunchFirework'
import FakeAuthServer from './FakeAuthServer'

//TODO: FakeAuthServer を修正してテストを通しましょう。
describe('認証サーバーのFakeのテスト', () => {
    it('ログイン済みのユーザーなら、ユーザー情報を返す', async () => {
        const fakeAuthServer = new FakeAuthServer()
        fakeAuthServer.login("userId_01")

        const user = await fakeAuthServer.getUser("userId_01")

        expect(user).toEqual({name: "user name", email: "example@mail.com"})
    })

    it('ユーザーがログイン済みでない場合、undefinedを返す', async () => {
        const fakeAuthServer = new FakeAuthServer()

        const user = await fakeAuthServer.getUser("userId_01")

        expect(user).toBeUndefined()
    })
})

//TODO: SpyFirework を修正して LaunchFirework を実装しましょう。
describe('LaunchFireworkImplのテスト', () => {
    it('launchBy()にログイン済みのユーザーIDを渡した場合、花火が打ち上げられる', async () => {
        const fakeAuthServer = new FakeAuthServer()
        const spyFirework = new SpyFirework()
        const launchFirework = new LaunchFireworkImpl(spyFirework, fakeAuthServer)
        launchFirework.login("userId_01")

        await launchFirework.launchBy("userId_01")

        expect(spyFirework.fire_wasCalled).toBeTruthy()
    })

    it('launchBy()にログイン済みでないユーザーIDを渡した場合、花火が打ち上げられない', async () => {
        const fakeAuthServer = new FakeAuthServer()
        const spyFirework = new SpyFirework()
        const launchFirework = new LaunchFireworkImpl(spyFirework, fakeAuthServer)
        launchFirework.login("userId_01")

        await launchFirework.launchBy("userId_02")

        expect(spyFirework.fire_wasCalled).not.toBeTruthy()
    })
})