class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map();
        const result = [];

        for(const num of nums){
           map.set(num, (map.get(num) || 0) +1)
        }

        const maxResults = map.values().toArray().sort((a,b)=> b-a);
        console.log(maxResults)
        for(let i=0; i<k; i++){
             const keys =  [...map.keys()];

            for(const key of keys){
                if(map.get(key) === maxResults[i]){
                    result.push(key);
                    map.delete(key)
                }
            }
        }
      return result;

    }
}
