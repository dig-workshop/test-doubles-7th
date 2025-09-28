import {DefaultCheckedPassword} from "./DefaultCheckPassword";
import {LaunchFireworkImpl} from "./LaunchFirework";
import DefaultFirework from "./DefaultFirework";


// !!!↓ のような返り値のない(void)のDummyFirework classを作成してくもらう
// class DummyFirework implements DefaultFirework{
//     fire(): void {
//     }
// }

describe('LaunchFireworkImpl（花火打ち上げ装置）のテスト', () => {
    // TODO①:本物の花火(defaultFirework)を使わずにテストが通るように修正してください。
    it('間違ったパスワードの場合、validationCheckをするとerrorをthrowする', () => {

        // 現状のコードですが、テストとしてはパスしてしまいます。
        // ですが、花火打ち上げ装置 = defaultFireworks は現在修理中のため、そのまま使うと不具合を起こすリスクがあります。
        // 正しくテストが実行できるように defaultFirework を使わず DummyFirework classを作成してテストを修正してください。
        // なお、DummyFireworkはこのファイル内に定義しても別ファイルで定義しても構いません。


        // !!! ↑ defaultFireworkは打上装置じゃなく花火そのもの
        // => 花火は古い or 不良品の可能性があるため、そのまま使ってしまうとうまく打ち上がらなかったり不具合を起こすリスクがあります。


        const defaultFirework = new DefaultFirework()
        const defaultCheckPassword = new DefaultCheckedPassword()
        const invalidPassword = 'invalidPassword'
        const launchFirework = new LaunchFireworkImpl(defaultFirework, defaultCheckPassword, invalidPassword)

        expect(() => launchFirework.validationCheck()).toThrowError()
    })
})
