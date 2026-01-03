type Importance = 'niska' | 'średnia' | 'wysoka';

function log<T>(action: T, importance: Importance) {
    console.log("Zdarzenie:", action);
    console.log("Ważność:", importance);
}

function logWithTimestamp<T>(action: T, importance: Importance, timestampInSec: number) {
    setTimeout(() => log(action, importance), timestampInSec * 1000);
}

interface UserEvent {
    type: 'user';
    userId: string;
    message: string;
}
interface SystemEvent {
    type: 'system';
    systemId: string;
    message: string;
}
interface ErrorEvent {
    type: 'error';
    errorId: string;
    errorMessage: string;
}

type AnyEvent = UserEvent | SystemEvent | ErrorEvent;

interface StoredLog {
    event: AnyEvent;
    importance: Importance;
}

class Logger {
    private logs: StoredLog[] = [];

    logEvent<T extends AnyEvent>(event: T, importance: Importance) {
        log(event, importance);
        this.logs.push({ event, importance });
    }

    logEventWithDelay<T extends AnyEvent>(event: T, importance: Importance, delaySec: number) {
        logWithTimestamp(event, importance, delaySec);
        this.logs.push({ event, importance });
    }

    filter(type?: AnyEvent['type'], importance?: Importance) {
        return this.logs.filter(l =>
            (!type || l.event.type === type) &&
            (!importance || l.importance === importance)
        );
    }
}

const logger = new Logger();

logger.logEvent({ type: 'user', userId: 'U1', message: 'Login' }, 'niska');
logger.logEvent({ type: 'system', systemId: 'SYS', message: 'Boot' }, 'średnia');
logger.logEventWithDelay({ type: 'error', errorId: 'E1', errorMessage: 'Fail' } as ErrorEvent, 'wysoka', 1);

console.log(logger.filter(undefined, 'średnia'));


