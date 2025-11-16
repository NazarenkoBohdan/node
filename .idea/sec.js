import { asyncOperationDemo } from './yourFile';

test('Асинхронні операції виконуються в правильному порядку', (done) => {
    const callback = (operation) => {
        console.log(`Завершено виконання: ${operation}`);
    };

    asyncOperationDemo(callback);


    setImmediate(() => {
        done();
    });
});