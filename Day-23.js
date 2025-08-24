function minWindowDeliveries(deliveries, required) {
    let requiredSet = new Set(required);
    let requiredCount = requiredSet.size;
    let freq = new Map();

    let left = 0, minLen = Infinity, formed = 0;
   for (let right = 0; right < deliveries.length; right++) {
        let item = deliveries[right];
        freq.set(item, (freq.get(item) || 0) + 1);

        if (requiredSet.has(item) && freq.get(item) === 1) {
            formed++;
        }
      while (formed === requiredCount) {
            minLen = Math.min(minLen, right - left + 1);

            let leftItem = deliveries[left];
            freq.set(leftItem, freq.get(leftItem) - 1);

            if (requiredSet.has(leftItem) && freq.get(leftItem) === 0) {
                formed--;
            }
            left++;
        }
    }
return minLen === Infinity ? -1 : minLen;
}
let deliveries = ["tomato", "onion", "bread", "lettuce", "tomato", "cheese", "onion"];
let required = ["tomato", "cheese", "onion"];

console.log(minWindowDeliveries(deliveries, required));