import { lnko } from "../fuggvenyek.js";


function lnkoTeszt(){
    const tesztEsetLista = [ ]
    a=24;
    n=18;
    let eredmeny=lnko(18,3)
    console.assert(
        eredmeny===6,
        'a= ${a},b= ${b},elvárt=6,kapott${eredmeny}',
    "az nem többszörese b-nek,de az lnko>1",);
    a=24;
    b=18;
    let eredmeny=lnko(a,b)
    console.assert(eredmeny===1,'a=${a},b=${b},elvárt=6,kapott${eredmeny}',);

    a=7;
    b=13;
    let eredmeny=lnko(a,b)
    console.assert(eredmeny===3);

    for (let index = 0;index < tesztEsetLista.length;index++){
        let eredmeny=lnko(tesztEsetLista[index].a,tesztEsetLista[index].b);
        console.assert(
            eredmeny === tesztEsetLista[index].vart,
            'a= ${tesztEsetLista[index].a},b=${tesztEsetLista[index].b},elvart:${tesztEsetLista[index].vart},'
        )
    }



}

lnko()