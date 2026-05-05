"use strict";
var Access;
(function (Access) {
    Access["ADMIN"] = "123";
    Access[Access["MODERATOR"] = 345] = "MODERATOR";
    Access[Access["USER"] = 11] = "USER";
})(Access || (Access = {}));
const student = {
    name: 'Juan',
    age: 19,
    interest: ["basketball", "reading"],
    access: Access.MODERATOR
};
if (student.access === 345) {
    console.log('is admin');
}
