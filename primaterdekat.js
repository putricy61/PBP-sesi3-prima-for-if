//mencari bilangan prima terdekat dari angka yang diinput
// Putri Prisilia N. A. (20240040110)
let awal = 13
let batas = awal+1
for (let i = batas; i<=batas++ ; i++) {
    let faktor = 0
    for (let j = 1; j <= i; j++ ){
        if (i % j === 0)
            faktor++
    }
    if (faktor===2){
        console.log(`bilangan prima terdekat dari angka ${awal} adalah: ${i}`)
        break 
    }
}
//menggunakan break untuk menghentikan looping jika sudah menemukan angka sesuai kategori (faktor = 2)