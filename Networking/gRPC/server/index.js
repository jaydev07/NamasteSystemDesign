const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const PROTO_PATH = "./customers.proto";

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    arrays: true
});

const customersProto =  grpc.loadPackageDefinition(packageDefinition);

const server = new grpc.Server();

const customers = [{
    id: '1',
    name: 'Jaydev',
    age: 22,
    address: 'Gandhinagar',
}, {
    id: '2',
    name: 'JD',
    age: 24,
    address: 'Kudasan',
}]

server.addService(customersProto.CustomerService.service, {
    getAll: (call, callback) => {
        callback(null, { customers })
    },
    get: (call, callback) => {
        let customer = customers.find(customer => customer.id === call.request.id);

        if (customer) {
            callback(null, { customer });
        } else {
            callback(null, {
                code: grpc.status.NOT_FOUND,
                details: "Not Found"
            });
        }
    },
    insert: (call, callback) => {

    },
    update: (call, callback) => {

    },
    remove: (call, callback) => {

    },
})

server.bindAsync("127.0.0.1:30043", grpc.ServerCredentials.createInsecure());
server.start();