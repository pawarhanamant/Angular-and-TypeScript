export class LocalStorage {
     Get(key : string){
        return key in localStorage ? 
        JSON.parse(localStorage[key]) : null;
    }

    Set(key : string, value : any){
        localStorage[key] = JSON.stringify(value)
    }
}


