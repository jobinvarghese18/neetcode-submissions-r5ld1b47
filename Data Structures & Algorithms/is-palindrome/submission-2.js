class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
     const string = s.replaceAll(/[^a-zA-Z0-9]/g,'').toLowerCase()
     console.log(string,'string')
      for(let i=0; i<string.length/2; i++){
        console.log(string[i] !== string[string.length-i-1], string[i], string[string.length-1-i])
        if(string[i] !== string[string.length-i-1]){
            return false;
        }
      }
      return true;
    }
}
