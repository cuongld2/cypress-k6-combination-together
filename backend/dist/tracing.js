"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sdk_node_1 = require("@opentelemetry/sdk-node");
const exporter_trace_otlp_http_1 = require("@opentelemetry/exporter-trace-otlp-http");
const auto_instrumentations_node_1 = require("@opentelemetry/auto-instrumentations-node");
console.log('Initializing OpenTelemetry tracing...');
const jaegerExporter = new exporter_trace_otlp_http_1.OTLPTraceExporter({
    url: 'http://jaeger-collector.istio-system.svc.cluster.local:4318/v1/traces',
});
console.log('OTLP Exporter configured with URL:', 'http://jaeger-collector.istio-system.svc.cluster.local:4318/v1/traces');
const sdk = new sdk_node_1.NodeSDK({
    serviceName: 'backend-service',
    traceExporter: jaegerExporter,
    instrumentations: [
        (0, auto_instrumentations_node_1.getNodeAutoInstrumentations)({
            '@opentelemetry/instrumentation-http': {
                enabled: true,
            },
            '@opentelemetry/instrumentation-express': {
                enabled: true,
            },
            '@opentelemetry/instrumentation-ioredis': {
                enabled: true,
            },
            '@opentelemetry/instrumentation-pg': {
                enabled: true,
            },
        }),
    ],
});
sdk.start();
process.on('SIGTERM', () => {
    sdk
        .shutdown()
        .then(() => console.log('Tracing terminated'))
        .catch((error) => console.error('Error terminating tracing', error))
        .finally(() => process.exit(0));
});
exports.default = sdk;
//# sourceMappingURL=tracing.js.map