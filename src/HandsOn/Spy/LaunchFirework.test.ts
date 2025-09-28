// !!!このファイルは変更しないでください!!!
import {SpyFirework} from './SpyFirework'
import {LaunchFireworkImpl} from './LaunchFirework'
import {FailureAuthStub, SuccessAuthStub} from "./AuthStubs";

//TODO: SpyFirework を正しく設定し、LaunchFirework の実装を進めましょう。
describe('花火打ち上げシステム（LaunchFireworkImpl）のテスト', () => {

    it('正しいパスワードの場合、spyFirework.fire(）が呼ばれること', () => {
        const spyFirework = new SpyFirework()
        const successAuthStub = new SuccessAuthStub()
        const launchFirework = new LaunchFireworkImpl()


        launchFirework.launch(spyFirework, successAuthStub)


        expect(spyFirework.fire_wasCalled).toBeTruthy()
    })

    // ※下のテストは、上のテストが通った後何もせずに通ってしまうテストになってしまっています。
    //  実装後にテストが正しく書けているか、fire_wasCalledの値を反転させて確認してみてください。
    it('間違ったパスワードの場合、spyFirework.fire(）が呼ばれないこと', () => {
        const spyFirework = new SpyFirework()
        const failureAuthStub = new FailureAuthStub()
        const launchFirework = new LaunchFireworkImpl()


        launchFirework.launch(spyFirework, failureAuthStub)


        expect(spyFirework.fire_wasCalled).toBeFalsy()
    })
})
