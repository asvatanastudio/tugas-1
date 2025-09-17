const user = {
    nama: 'budi',
    sayHi: function() {
        console.log(`hallo, nama saya ${this.nama}`);
        
        setTimeout(() => {
            console.log(`hallo, nama saya ${this.nama}`);
        }, 1000);
    }
};

user.sayHi();
