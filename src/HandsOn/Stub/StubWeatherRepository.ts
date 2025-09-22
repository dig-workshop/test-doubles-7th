import {Weather, WeatherRepository} from './Types'

// getByCityの返り値 が正しく Stub の役割を果たすように書き換えてください
export class StubWeatherRepository implements WeatherRepository {
    getByCity_returnValue: Promise<Weather> = Promise.resolve(Weather.SUNNY)

    getByCity(city: string): Promise<Weather> {
        // TODO②: 返り値としてWeather.SUNNY以外の値も返せるように書き換えてください
        return Promise.resolve(Weather.SUNNY)
    }
}
