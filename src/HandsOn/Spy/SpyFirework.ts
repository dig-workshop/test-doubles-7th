import {Firework} from "./Types";

// TODO: 正しくSpyの役割を果たすように書き換えてください
export class SpyFirework implements Firework {
    fire_wasCalled = false
    fire() {
        //TODO①: fire_wasCalledを使って、fireメソッドが呼ばれたことを記録できるように書き加えてください
    }
}