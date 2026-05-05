enum Access {ADMIN = '123' , MODERATOR =345, USER = 11}

const student: {
    name: string;
    age: number;
    gender?: string;
    interest : string[]
    access : Access

} = {
    name : 'Juan',
    age : 19,
    interest : ["basketball", "reading"],
    access : Access.MODERATOR

}

if(student.access === 345){
    console.log('is admin')
}