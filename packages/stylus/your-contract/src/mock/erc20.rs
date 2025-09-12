use alloc::vec::Vec;

use openzeppelin_stylus::token::erc20::{Erc20, IErc20};
use stylus_sdk::{
    alloy_primitives::{Address, U256},
    prelude::*,
};

sol_storage! {
    pub struct MockERC20 {
        #[borrow]
        Erc20 erc20
    }
}

unsafe impl TopLevelStorage for MockERC20 {}

#[public]
#[inherit(Erc20)]
impl MockERC20 {
    #[constructor]
    pub fn constructor(&mut self, address: Address, initial_supply: U256) -> Result<(), Vec<u8>> {
        self.erc20._mint(address, initial_supply)?;
        Ok(())
    }

    pub fn balance_of(&self, address: Address) -> U256 {
        self.erc20.balance_of(address)
    }
}
