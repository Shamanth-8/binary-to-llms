// Threads.java : threads, a race condition, and three ways to fix it
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicLong;

public class Threads {
    static long unsafeCounter = 0;
    static long syncCounter = 0;
    static final AtomicLong atomicCounter = new AtomicLong();

    static synchronized void syncIncrement() { syncCounter++; }

    public static void main(String[] args) throws Exception {
        int threads = 4, perThread = 1_000_000;

        List<Thread> list = new ArrayList<>();
        for (int t = 0; t < threads; t++) {
            Thread th = new Thread(() -> {
                for (int i = 0; i < perThread; i++) {
                    unsafeCounter++;            // read, add, write: not atomic, so updates get lost
                    syncIncrement();            // only one thread at a time
                    atomicCounter.incrementAndGet(); // a single atomic CPU instruction
                }
            });
            list.add(th);
            th.start();
        }
        for (Thread th : list) th.join();       // wait for all threads to finish

        long expected = (long) threads * perThread;
        System.out.println("expected      " + expected);
        System.out.println("unsafe        " + unsafeCounter + (unsafeCounter == expected ? "" : "   <- lost updates (race condition)"));
        System.out.println("synchronized  " + syncCounter);
        System.out.println("atomic        " + atomicCounter.get());

        // In real code, use a thread pool instead of creating threads by hand
        ExecutorService pool = Executors.newFixedThreadPool(4);
        List<Future<Long>> results = new ArrayList<>();
        for (int part = 0; part < 4; part++) {
            final long start = part * 25_000_000L + 1, end = (part + 1) * 25_000_000L;
            results.add(pool.submit(() -> {
                long sum = 0;
                for (long x = start; x <= end; x++) sum += x;
                return sum;
            }));
        }
        long total = 0;
        for (Future<Long> f : results) total += f.get();
        pool.shutdown();
        System.out.println("sum 1..100,000,000 with a pool = " + total);

        // Java 21: virtual threads, cheap enough to start thousands
        try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {
            List<Future<Integer>> fs = new ArrayList<>();
            for (int i = 0; i < 10_000; i++) {
                final int id = i;
                fs.add(exec.submit(() -> { Thread.sleep(10); return id; }));
            }
            long done = 0;
            for (Future<Integer> f : fs) { f.get(); done++; }
            System.out.println("10,000 virtual threads each slept 10 ms, finished: " + done);
        }
    }
}
