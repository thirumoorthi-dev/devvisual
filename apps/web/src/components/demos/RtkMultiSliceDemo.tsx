import { Bell, LogIn, LogOut, ShoppingCart, Trash2, User } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  addToCart,
  clearCart,
  clearNotifications,
  DemoProduct,
  loginUser,
  logoutUser,
  pushNotification,
  removeFromCart,
} from '../../store/multiSliceDemo';
import { StateInspector } from '../common/StateInspector';

const CATALOG: DemoProduct[] = [
  { id: 'p1', name: 'React Handbook', price: 29 },
  { id: 'p2', name: 'Redux Toolkit Guide', price: 39 },
  { id: 'p3', name: 'TypeScript Pro Pack', price: 49 },
];

interface RtkMultiSliceDemoProps {
  onTriggerStepSequence?: () => void;
}

export function RtkMultiSliceDemo({
  onTriggerStepSequence,
}: RtkMultiSliceDemoProps) {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.multiUser);
  const cart = useAppSelector((s) => s.multiCart);
  const notifications = useAppSelector((s) => s.multiNotifications);

  const handleLogin = () => {
    dispatch(loginUser({ name: 'Ananya Rao', role: 'Junior Dev' }));
    dispatch(
      pushNotification({
        message: 'multiUser/loginUser -> Signed in as Ananya Rao',
        kind: 'success',
      })
    );
    onTriggerStepSequence?.();
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    dispatch(
      pushNotification({
        message: 'multiUser/logoutUser -> Session cleared',
        kind: 'warning',
      })
    );
    onTriggerStepSequence?.();
  };

  const handleAdd = (product: DemoProduct) => {
    dispatch(addToCart(product));
    dispatch(
      pushNotification({
        message: `multiCart/addToCart -> Added ${product.name}`,
        kind: 'info',
      })
    );
    onTriggerStepSequence?.();
  };

  const handleCheckout = () => {
    if (!user.isLoggedIn) {
      dispatch(
        pushNotification({
          message: 'Please sign in via userSlice before checking out.',
          kind: 'warning',
        })
      );
      return;
    }
    const total = cart.totalAmount;
    dispatch(clearCart());
    dispatch(
      pushNotification({
        message: `Order confirmed ($${total}) for ${user.name}! Cart cleared.`,
        kind: 'success',
      })
    );
    onTriggerStepSequence?.();
  };

  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-cyan-500/30 bg-surface-900 p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <User className="w-4 h-4" />
            userSlice (state.multiUser)
          </div>
          {user.isLoggedIn ? (
            <div className="space-y-3">
              <div className="rounded-lg bg-surface-950 border border-slate-800 p-3">
                <div className="text-sm font-semibold text-white">
                  {user.name}
                </div>
                <div className="text-xs text-slate-400">{user.role}</div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-lg bg-surface-950 border border-dashed border-slate-800 p-3 text-xs text-slate-400">
                Guest session — sign in to unlock checkout.
              </div>
              <button
                onClick={handleLogin}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold text-white"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign In as Ananya
              </button>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-violet-500/30 bg-surface-900 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-300">
              <ShoppingCart className="w-4 h-4" />
              cartSlice (state.multiCart)
            </div>
            <span className="text-xs font-mono text-emerald-300 font-bold">
              ${cart.totalAmount}
            </span>
          </div>

          <div className="space-y-1.5">
            {CATALOG.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-lg bg-surface-950 border border-slate-800 px-3 py-2 text-xs"
              >
                <span className="text-slate-200">
                  {p.name}{' '}
                  <span className="text-slate-500 font-mono">${p.price}</span>
                </span>
                <button
                  onClick={() => handleAdd(p)}
                  className="px-2 py-1 rounded bg-violet-600 hover:bg-violet-500 text-[11px] font-semibold text-white"
                >
                  + Add
                </button>
              </div>
            ))}
          </div>

          {cart.items.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              {cart.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-[11px] text-slate-300"
                >
                  <span>
                    {item.name} × {item.qty}
                  </span>
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="text-rose-400 hover:text-rose-300"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
              <button
                onClick={handleCheckout}
                className="w-full mt-2 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white"
              >
                Checkout (${cart.totalAmount})
              </button>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-amber-500/30 bg-surface-900 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Bell className="w-4 h-4" />
              notificationSlice
            </div>
            <button
              onClick={() => dispatch(clearNotifications())}
              className="text-[11px] text-slate-400 hover:text-white"
            >
              Clear
            </button>
          </div>

          <div className="space-y-1.5 max-h-56 overflow-y-auto">
            {notifications.items.length === 0 ? (
              <div className="text-xs text-slate-500 text-center py-6">
                Interact with userSlice or cartSlice to watch cross-slice alerts appear here.
              </div>
            ) : (
              notifications.items.map((note) => (
                <div
                  key={note.id}
                  className="rounded-lg border border-slate-800 bg-surface-950 px-3 py-2 text-[11px] space-y-0.5"
                >
                  <div
                    className={
                      note.kind === 'success'
                        ? 'text-emerald-300'
                        : note.kind === 'warning'
                          ? 'text-amber-300'
                          : 'text-cyan-300'
                    }
                  >
                    {note.message}
                  </div>
                  <div className="text-[10px] font-mono text-slate-500">
                    {note.timestamp}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <StateInspector
        title="Single Root Redux Store (3 Combined Slices)"
        badgeText="Live RTK Store"
        data={{
          multiUser: user,
          multiCart: cart,
          multiNotifications: {
            count: notifications.items.length,
            latest: notifications.items[0]?.message ?? null,
          },
        }}
      />
    </div>
  );
}
