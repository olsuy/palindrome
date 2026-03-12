function Palindrome(number){
let original = number
let reverse = 0

while(number > 0){
    let Ld = number % 10;
    reverse = reverse * 10
    reverse = reverse + Ld
    number = number - Ld
    number = number / 10
    
}
return original == reverse
}

Palindrome(121)
Palindrome(123)