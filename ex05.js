// ① ユーザー入力
let input = prompt("文字列を入力してください");

// ② 対称チェック関数
function isPalindrome(str) {
  // 文字列を逆にする
  let reversed = str.split("").reverse().join("");

  // 比較
  return str === reversed;
}
// ③ 結果表示
if (isPalindrome(input)) {
  alert("Không phải là chuỗi đối xứng");
} else {
  alert("Là chuỗi đối xứng");
}