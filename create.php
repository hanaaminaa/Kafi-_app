<?php
include 'db.php';
$naziv = $_POST['naziv'];
$cijena = $_POST['cijena'];
$sql = "INSERT INTO artikli (naziv, cijena) VALUES ('$naziv', '$cijena')";
if ($conn->query($sql)) { echo "Uspješno dodano"; }
?>