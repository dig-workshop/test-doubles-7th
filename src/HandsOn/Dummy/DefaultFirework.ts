// !!!このファイルは変更しないでください!!!
import {Firework} from './Types'

export default class DefaultFirework implements Firework {
    fire(): void {
        // !!!これは打ち上げ装置ではなく、花火だと思うので、↓ の方が適切かも
        // throw new Error("⚠⚠⚠この花火は不良品のため打ち上げしないでください⚠⚠⚠")
        throw new Error("🎆🎆🎆花火打ち上げ装置は修理中です🎆🎆🎆")
    }
}