import {LaunchFireworkSystem, Weather, WeatherRepository} from './Types'


export class LaunchFireworkImpl implements LaunchFireworkSystem {
    weatherRepository: WeatherRepository

    constructor(weatherRepository: WeatherRepository) {
        this.weatherRepository = weatherRepository
    }
    // !!!stringを返すversion、これは相応しくないようなので下のbooleanを返すversionを使う？
    // async launch(city: string): Promise<string> {
    //     // TODO①:最初の晴れの時のテストが通るように書き換えてください
    //     // TODO③:weatherRepositoryのgetByCityメソッドの返り値によって返す値を変え、晴れの時以外もテストが通るように書き換えてください
    //     return Promise.resolve('')
    // }
    async launch(city: string): Promise<boolean> {
        // TODO①:最初の晴れの時のテストが通るように書き換えてください
        // TODO③:weatherRepositoryのgetByCityメソッドの返り値によって返す値を変え、晴れの時以外もテストが通るように書き換えてください
        return Promise.resolve(false)
    }
}
