import {Weather} from './Types'
import {LaunchFireworkImpl} from './LaunchFirework'
import {StubWeatherRepository} from './StubWeatherRepository'
import {SpyWeatherRepository} from './SpyWeatherRepository'

describe('LaunchFireworkImpl（花火打ち上げ装置）のテスト', () => {
    //TODO: まずは最初のテストが通るように LaunchFirework に機能を実装しましょう
    it('天気が晴れの場合、返り値が 花火を打ち上げました になること', async () => {
        const stubWeatherRepository = new StubWeatherRepository()
        stubWeatherRepository.getByCity_returnValue = Promise.resolve(Weather.SUNNY)
        const launchFirework = new LaunchFireworkImpl(stubWeatherRepository)


        const result = await launchFirework.launch('')


        expect(result).toBe('花火を打ち上げました')
    })
    //TODO: 次にStubWeatherRepository と LaunchFirework を修正して、雨と晴れ両方テストできるようにしてください。
    it('天気が晴れ以外の場合、返り値が 中止しました になること', async () => {
        const stubWeatherRepository = new StubWeatherRepository()
        stubWeatherRepository.getByCity_returnValue = Promise.resolve(Weather.RAINY)
        const launchFirework = new LaunchFireworkImpl(stubWeatherRepository)


        const result = await launchFirework.launch('')


        expect(result).toBe('中止しました')
    })
    //TODO: 最後にSpyWeatherRepositoryを修正して、都市名を渡していることを確認してください。
    it('花火打ち上げ場所の都市名を渡していること', async () => {
        const spyWeatherRepository = new SpyWeatherRepository()
        const launchFirework = new LaunchFireworkImpl(spyWeatherRepository)


        await launchFirework.launch('Toyota')


        expect(spyWeatherRepository.getByCity_arg).toEqual('Toyota')
    })
})
