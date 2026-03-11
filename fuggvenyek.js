function Lnkotest2(n) {

    let z = 0;
    while(n > 0){
        z = n % 10;
        n = Math.floor(n / 10);
    }

}


    testEsetLista = [
        
    { a: -12,b: 8,  elvart: 4,  szoveg: 'Negatív szám' },
    { a: 48, b: 180,elvart: 12, szoveg: 'Nagyobb számok' },

    ]
    

    for (let i = 0; i < testEsetLista.length; i++) {
        let eredmeny = lnko(testEsetLista[i].a, testEsetLista[i].b)
        console.assert(
            eredmeny == testEsetLista[i].elvart,
            ' a=${testEsetLista[i].a} b=${testEsetLista[i].b} elvart=${testEsetLista[i].elvart} testEsetLista[i].szoveg,'
        );
    }


Lnkotest2();