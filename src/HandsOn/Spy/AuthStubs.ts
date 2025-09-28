import {Auth} from "./Types";


export class SuccessAuthStub implements Auth {
    // !!!テストでusernameとpasswordの値は問わないので、混乱させないようにそれも明記する？
    authenticate(username: string,  password: string): boolean {
        return true
    }
}

export class FailureAuthStub implements Auth {
    authenticate(username: string,  password: string): boolean {
        return false
    }
}