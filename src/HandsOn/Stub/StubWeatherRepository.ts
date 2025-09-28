import {Weather, WeatherRepository} from './Types'

// !!!これまでのstubのやり方はあまり良くないため、削除する
// getByCityの返り値 が正しく Stub の役割を果たすように書き換えてください
export class StubWeatherRepository implements WeatherRepository {
    getByCity_returnValue: Promise<Weather> = Promise.resolve(Weather.SUNNY)

    getByCity(city: string): Promise<Weather> {
        // TODO②: 返り値としてWeather.SUNNY以外の値も返せるように書き換えてください
        return Promise.resolve(Weather.SUNNY)
    }
}

export class StubSunnyWeatherRepository implements WeatherRepository {
    getByCity(city: string): Promise<Weather> {
        return Promise.resolve(Weather.SUNNY)
    }
}

// TODO②: 雨の時のテストができるように StubRainyWeatherRepository を追加してください
// export class StubRainyWeatherRepository implements WeatherRepository {}
