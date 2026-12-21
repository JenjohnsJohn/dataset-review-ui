const rows = [
  {id:1,text:"When will it arrive?",label:"Shipping"},
  {id:2,text:"Can I change my plan?",label:"Subscription"},
  {id:3,text:"The package is damaged",label:"Subscription"}
].map(item=>({...item,decision:"Pending"}))

const reviewed = items => items.filter(r=>["Accept","Reject"].includes(r.decision)).length
const serialize = items => JSON.stringify(items,null,2)
if(typeof module !== "undefined") module.exports={rows,reviewed,serialize}
