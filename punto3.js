use("ISIS2304F10202620");
db.customers.aggregate([
  {$lookup: {
  	from: "transactions",
    localField: "accounts",
    foreignField: "account_id",
    as: "transacciones"
  }},
  {$unwind: "$transacciones"},
  {$unwind: "$transacciones.transactions"},
  {$group: {
    _id: {username: "$username", symbol: "$transacciones.transactions.symbol"},
    total_symbol: {$sum: 1}
  }
},
  {$sort: {total_symbol: -1}},
  {$group: {
    _id: "$_id.username",
    simbolo: {$first: "$_id.symbol"}
  }}
])
