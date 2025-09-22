import { DefaultCheckedPassword } from "./DefaultCheckPassword";
import { LaunchFireworkImpl } from "./LaunchFirework";
import DefaultFirework from "./DefaultFirework";

describe('LaunchFireworkImpl（花火打ち上げ装置）のテスト', () => {
    it('間違ったパスワードの場合、errorがthrowされる_validationCheck', () => {

        //TODO①:
        // 現状のコードですが、テストとしてはパスしてしまいます。
        // ですが、花火打ち上げ装置 = defaultFireworks は現在修理中のため、そのまま使うと不具合を起こすリスクがあります。
        // 正しくテストが実行できるように defaultFirework を使わず dummyFirework classを作成してテストを修正してください。
        // なお、DummyFirework classはこのファイル内に定義しても構いません。

        const defaultFirework= new DefaultFirework()
        const defaultCheckPassword = new DefaultCheckedPassword()
        const invalidPassword = '88event'
        const launchFirework = new LaunchFireworkImpl(defaultFirework, defaultCheckPassword, invalidPassword)

        expect(() => launchFirework.validationCheck()).toThrowError()
    })
})
