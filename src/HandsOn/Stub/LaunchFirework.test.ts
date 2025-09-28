import {Weather} from './Types'
import {LaunchFireworkImpl} from './LaunchFirework'
import {StubWeatherRepository} from './StubWeatherRepository'
import {SpyWeatherRepository} from './SpyWeatherRepository'

describe('LaunchFireworkImpl（花火打ち上げ装置）のテスト', () => {
    //TODO: まずは最初のテストが通るように LaunchFirework に機能を実装しましょう
    it('天気が晴れの場合、返り値が true になること', async () => {
        // ↓ これまでのやり方
        // const stubWeatherRepository = new StubWeatherRepository()
        // stubWeatherRepository.getByCity_returnValue = Promise.resolve(Weather.SUNNY)
        // const launchFirework = new LaunchFireworkImpl(stubWeatherRepository)

        // expect(result).toBe('花火を打ち上げました')

        // ↓ StubSunnyWeatherRepositoryを使うやり方（こっちの方がわかりやすい）
        const stubSunnyWeatherRepository = new StubWeatherRepository()
        const launchFirework = new LaunchFireworkImpl(stubSunnyWeatherRepository)


        const result = await launchFirework.launch('')

        // booleanの返り値の方がUIがない分、誰でもわかりやすい？
        expect(result).toBeTruthy()
    })
    //TODO: 次に、天気が晴れ以外の場合もテストできるように launch を修正してテストを書いてください。
    it('天気が晴れ以外の場合、返り値が false になること', async () => {
        // ↓ これまでのやり方
        // const stubWeatherRepository = new StubWeatherRepository()
        // stubWeatherRepository.getByCity_returnValue = Promise.resolve(Weather.RAINY)
        // const launchFirework = new LaunchFireworkImpl(stubWeatherRepository)

        // expect(result).toBe('中止しました')


        // !!!↓ StubRainyWeatherRepositoryを使うやり方（こっちの方がわかりやすい）
        // !!!StubRainyWeatherRepository を作っておいて、↓はない状態でテストを追加してもらう方が良い？


        // const stubRainyWeatherRepository = new StubRainyWeatherRepository()
        // const launchFirework = new LaunchFireworkImpl(stubRainyWeatherRepository)
        //
        //
        // const result = await launchFirework.launch('')
        //
        //
        // expect(result).toBeFalsy()
    })
    // // !!!このspyのテストはstubの単元では要らないので消す
    // // TODO: 最後にSpyWeatherRepositoryを修正して、都市名を渡していることを確認してください。
    // it('花火打ち上げ場所の都市名を渡していること', async () => {
    //     const spyWeatherRepository = new SpyWeatherRepository()
    //     const launchFirework = new LaunchFireworkImpl(spyWeatherRepository)
    //
    //
    //     await launchFirework.launch('Toyota')
    //
    //
    //     expect(spyWeatherRepository.getByCity_arg).toEqual('Toyota')
    // })
})
