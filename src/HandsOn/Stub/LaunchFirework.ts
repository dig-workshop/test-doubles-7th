import {LaunchFireworkSystem, Weather, WeatherRepository} from './Types'


export class LaunchFireworkImpl implements LaunchFireworkSystem {
    weatherRepository: WeatherRepository

    constructor(weatherRepository: WeatherRepository) {
        this.weatherRepository = weatherRepository
    }

    async launch(city: string): Promise<string> {
        // TODO①:最初の晴れの時のテストが通るように書き換えてください
        // TODO③:weatherRepositoryのgetByCityメソッドの返り値によって返す値を変え、晴れの時以外もテストが通るように書き換えてください
        return Promise.resolve('')
    }
}
