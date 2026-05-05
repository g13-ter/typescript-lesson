// Step 1: Naghimo ta og interface nga murag rule o guide.
// Ginaingon ani unsay dapat sulod sa object para mahimong sakto nga model.
interface ModelType{
    // Step 2: Ang unang kinahanglan kay "type".
    // Kini nagpasabot unsa nga klase sa sakyanan, pananglitan car o bus.
    type : string,
    // Step 3: Sunod kay "color".
    // Kini nagpasabot unsa ang kolor sa sakyanan.
    color : string,
    // Step 4: Kinahanglan pud naay function nga "event".
    // Ang function mura ni siyag action nga pwede buhaton sa model.
    event : ()=> void;
}

// Step 5: Naghimo ta og class nga Vehicle.
// Ang class mura og hulmahan o blueprint sa atong buhaton nga object.
class Vehicle{
    // Step 6: Naa ni siyay property nga modelType.
    // Pasabot ani, ang sulod sa Vehicle kinahanglan object nga mosunod sa ModelType.
    modelType : ModelType
    
    // Step 7: Ang constructor automatic modagan inig himo og bagong Vehicle.
    // Dinhi niya dawaton ang model nga imong ihatag.
    constructor(model : ModelType){
        // Step 8: Ang "this" nagpasabot sa current object nga gihimo karon.
        // Busa ang model nga imong gipasa, ibutang niya sa this.modelType.
        this.modelType = model;
    }
} 

// Step 9: Karon naghimo ta og tinuod nga object.
// Kini nga object mosunod sa rules nga naa sa ModelType.
let model_type = { 
    // Step 10: Gi-set nato ang type sa sakyanan as car.
    type : 'car',
    // Step 11: Gi-set nato ang color as blue.
    color : 'blue',
    // Step 12: Naghimo ta og event function.
    // Kung tawagon ni, mo-print siyag "event function" sa console.
    event : () => {
        console.log('event function')
    },
}

// Step 13: Naghimo ta og bagong Vehicle gamit ang model_type nga object.
// Ang "new Vehicle(model_type)" pasabot naghimo kag bag-ong object gikan sa class.
const car =  new Vehicle(model_type);

// Step 14: Sa katapusan, atong ipakita ang sulod sa car sa console.
// Makita nimo dinha nga ang car naa siyay modelType nga adunay type, color, ug event.
console.log(car)