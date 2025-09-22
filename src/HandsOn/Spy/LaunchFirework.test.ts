// !!!このファイルは変更しないでください!!!
import {SpyFirework} from './SpyFirework'
import {LaunchFireworkImpl} from './LaunchFirework'

//TODO: SpyFirework を正しく設定し、LaunchFirework の実装を進めましょう。
describe('花火打ち上げシステム（LaunchFireworkImpl）のテスト', () => {

    it('正しいパスワードの場合、spyFirework.fire(）が呼ばれていること', () => {
        const spyFirework = new SpyFirework()
        const correctPassword = '55party'
        const launchFirework = new LaunchFireworkImpl(spyFirework, correctPassword)


        launchFirework.launch()


        expect(spyFirework.fire_wasCalled).toBeTruthy()
    })

    // ※上のテストが通った後、何もせずに通ってしまうテストになってしまっています。
    //  実装後にテストが正しく書けているか、fire_wasCalledの値を反転させて確認してみてください。
    it('間違ったパスワードの場合、spyFirework.fire(）が呼ばれないこと', () => {
        const spyFirework = new SpyFirework()
        const invalidPassword = '88event'
        const launchFirework = new LaunchFireworkImpl(spyFirework, invalidPassword)


        launchFirework.launch()


        expect(spyFirework.fire_wasCalled).not.toBeTruthy()
    })
})
