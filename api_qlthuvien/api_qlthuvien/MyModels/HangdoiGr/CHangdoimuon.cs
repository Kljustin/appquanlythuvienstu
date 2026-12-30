using System.Collections.Concurrent;

namespace api_qlthuvien.MyModels.HangdoiGr
{
    public static class CHangdoimuon
    {
        private static readonly ConcurrentDictionary<string, SemaphoreSlim> _locks = new();
        public static SemaphoreSlim GetLock(string masach)
        {
            return _locks.GetOrAdd(masach, _ => new SemaphoreSlim(1, 1));
        }
    }
}
