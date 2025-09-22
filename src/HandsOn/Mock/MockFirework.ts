import {Firework} from "./Types";

// TODO: Mock の役割を果たすように書き換えてください
export class MockFirework implements Firework {
    private fire_wasCalled = false
    private disable_wasCalled = false

    fire(): void {
        // TODO④: fire()が呼ばれたことを記録するように書き加えてください
    }
    disable(): void {
        // TODO⑤: disable()が呼ばれたことを記録するように書き加えてください
    }

    verifyFire() {
        // TODO⑥: fire()が呼ばれ、disable()が呼ばれていないことを検証する Mock となるテストコードを書き加えてください
        // ※ここで自己検証するため、expectで確認しましょう
    }

    verifyDisable() {
        // TODO⑦: disable()が呼ばれ、fire()が呼ばれていないことを検証する Mock となるテストコードを書き加えてください
        // ※ここで自己検証するため、expectで確認しましょう
    }
}