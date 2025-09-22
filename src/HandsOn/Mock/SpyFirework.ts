import {Firework} from './Types'

// TODO: Spy の役割を果たすように書き換えてください
export default class SpyFirework implements Firework {
    fire_wasCalled = false
    disable_wasCalled = false

    fire(): void {
        //TODO①: fire()が呼ばれたことを記録するように書き加えてください
    }

    disable(): void {
        //TODO②: disable()が呼ばれたことを記録するように書き加えてください
    }
}