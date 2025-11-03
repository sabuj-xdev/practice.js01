var weight , height , BMI; 
weight = 156 ;
height= 5 ;
BMI = weight/height**2;
if (BMI<18){
    console.log ( "you are underweight.");
}
else if (BMI>=18 && BMI <=24)
{
    console.log ("you are normal.")
}
else if (BMI>=25 && BMI<=29){
    console.log (" you are overweight.")
}
else 
{
    console.log (" Otherwise, you are obese.")
} 
