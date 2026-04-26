<?php
include 'db.php';
$id = $_POST['id'];
$sql = "DELETE FROM artikli WHERE id=$id";
if ($conn->query($sql)) { echo "Uspješno obrisano"; }
?>