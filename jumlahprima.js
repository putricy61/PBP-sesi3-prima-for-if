//menjumlahkan hasil bilangan prima dari rentang tertentu
// Putri Prisilia N. A. (20240040110)
let awal = 90
let akhir = 200
let hasil = 0
console.log(`angka prima antara ${awal} dan ${akhir} adalah:`)
for (let i = awal; i <= akhir; i++) {
    let faktor = 0
    for (let j = 1; j <= i; j++ ){
        if (i % j === 0)
            faktor++
    }
    if (faktor===2){
        console.log(i)
        hasil = hasil + i
    }
}
console.log(`jika dijumlahkan menjadi: ${hasil}`)