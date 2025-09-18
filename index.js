let Mobile_type = ["Iphone X", "Iphone 11", "Iphone 12", "Iphone 13"];
let Mobile_Quantity = ["12", "10", "11", "13"];
let Mobile_price = ["100 $", "150 $", "170 $", "200 $"];

function Read_arr() {
    console.clear();
    console.table(Mobile_type);
    console.table(Mobile_Quantity);
    console.table(Mobile_price);
}
function Add_arr() {
    let Mobile_ = prompt("Please Enter Mobile type");
    let Quantity_ = prompt("Please Enter Mobile Quantitty ");
    let Price_ = prompt("Please Enter Mobile price ");
    Mobile_type.push(Mobile_);
    Mobile_Quantity.push(Quantity_);
    Mobile_price.push(Price_);
    Read_arr();
}
function Update_arr() {
    let Index_ = +prompt("Please Enter Mobile type index");
    let Mobile_NEW = prompt("Please Enter The new Mobile type");
    let Quantity_NEW = prompt("Please Enter the new Mobile Quantitty ");
    let Price_NEW = prompt("Please Enter the new Mobile price ");
    Mobile_type.splice(Index_, 1, Mobile_NEW);
    Mobile_Quantity.splice(Index_, 1, Quantity_NEW);
    Mobile_price.splice(Index_, 1, Price_NEW);
    Read_arr();
}
function Delete_arr() {
    let Index_ = +prompt("Please Enter Mobile index you want to remove");
    Mobile_type.pop(Index_);
    Mobile_Quantity.pop(Index_);
    Mobile_price.pop(Index_);
    Read_arr();
}
function Clear_arr(){
    console.clear()
}