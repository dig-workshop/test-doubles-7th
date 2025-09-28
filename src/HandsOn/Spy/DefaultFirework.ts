// !!!このファイルは変更しないでください!!!
import {Firework} from './Types'

export default class DefaultFirework implements Firework {
    //!!!テストがあらかじめspyを仕込んでいて、このconsole.logが絶対出ないので、
    //!!!最初はテストにdefaultFireworkを仕込んでおく？
    fire() {
        console.log("本物の花火が打ち上げられたよ")
    }
}