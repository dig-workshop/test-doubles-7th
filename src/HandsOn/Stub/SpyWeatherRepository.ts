import {Weather, WeatherRepository} from "./Types"

// !!!spyのrepositoryはstubでは使わないため削除する
// TODO: 正しくSpyの役割を果たすように書き換えてください
export class SpyWeatherRepository implements WeatherRepository {
    getByCity_arg = ''

    getByCity(city: string): Promise<Weather> {
        // TODO④: 引数として受け取った都市名を getByCity_arg にセットしてください
        return Promise.resolve(Weather.SUNNY) // ※この返り値は何でも良い
    }
}
