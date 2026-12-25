// Mở trang với sẵn một bản ghi âm: đường dẫn có ?ban=<mã bản ghi> thì lấy file đó ra rồi bỏ mã khỏi đường dẫn.
import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { findTake, takeFile } from './takes';

/** Gọi `open` một lần cho mỗi bản ghi, kèm các tham số khác trên đường dẫn. */
export function useTakeParam(open: (file: File, q: URLSearchParams) => void) {
  const [q, setQ] = useSearchParams(), want = q.get('ban'), done = useRef('');
  useEffect(() => {
    if (!want || done.current === want) return;
    done.current = want;
    void findTake(want).then(t => { if (t) open(takeFile(t), q); setQ({}, { replace: true }); });
  }, [want, q, open, setQ]);
}
