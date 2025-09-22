// !!!このファイルは変更しないでください!!!
import {MockFirework} from './MockFirework'
import {LaunchFireworkImpl} from './LaunchFirework'
import SpyFirework from './SpyFirework'

describe('花火打ち上げシステム（LaunchFireworkImpl）のテスト', () => {
//TODO: まずは SpyFirework を修正して、LaunchFirework を実装してください。
    describe('リファクタ前', () => {
        it('正しいpasswordが設定されている場合、花火を打ち上げて中止はしないこと', () => {
            const spyFirework = new SpyFirework()
            const correctPassword = '55party'
            const launchFirework = new LaunchFireworkImpl(spyFirework, correctPassword)


            launchFirework.launch()


            expect(spyFirework.fire_wasCalled).toBeTruthy()
            expect(spyFirework.disable_wasCalled).not.toBeTruthy()
        })

        it('不正なpasswordが設定されている場合、花火を打ち上げず中止すること', () => {
            const spyFirework = new SpyFirework()
            const invalidPassword = '88event'
            const launchFirework = new LaunchFireworkImpl(spyFirework, invalidPassword)


            launchFirework.launch()


            expect(spyFirework.fire_wasCalled).not.toBeTruthy()
            expect(spyFirework.disable_wasCalled).toBeTruthy()
        })
    })
// TODO: 上記のテストが通るように実装できたら、今度は SpyFirework を使わず MockFirework を使ってリファクタしてください。
// ※初めはMockFireworkが未実装のため何でも通ってしまうテストになってしまっています。
    describe('リファクタ後', () => {
        it('正しいpasswordが設定されている場合、花火を打ち上げて中止はしないこと', () => {
            const mockFirework = new MockFirework()
            const correctPassword = '55party'
            const launchFirework = new LaunchFireworkImpl(mockFirework, correctPassword)


            launchFirework.launch()


            mockFirework.verifyFire()
        })

        it('不正なpasswordが設定されている場合、花火を打ち上げず中止すること', () => {
            const mockFirework = new MockFirework()
            const invalidPassword = '88event'
            const launchFirework = new LaunchFireworkImpl(mockFirework, invalidPassword)


            launchFirework.launch()


            mockFirework.verifyDisable()
        })
    })
})

